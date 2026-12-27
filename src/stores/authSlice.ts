import type { StateCreator } from "zustand"
import type { Branch, GymBranchAuth, LoginForm, LoginResponse, Session } from "../types"
import { login, selectBranch, switchBranch as switchBranchService } from "../services/AuthService"
import { clearCredentials, clearSession, getRememberedCredentials, getSessionGeneration, readSession, saveCredentials, saveSession } from "../services/SessionServices"
import { logout } from "../services/AuthService";

type AuthStep = | "credentials" | "changePassword" | "requestTempPassword" | "branch" | "authenticated";
type Response = {
    success: boolean,
    message: string
}

export type AuthSliceType = {
    loginRequest: LoginForm,

    step: AuthStep,
    pendingLogin: LoginResponse | null,
    branches: GymBranchAuth[]

    isLoging: boolean,
    isSelectingBranch: boolean,
    isSwitchingBranch: boolean,

    sendCredentials: (request: LoginForm) => Promise<Response>,
    selectBranch: (branch: GymBranchAuth) => Promise<Response>,
    goBackStep: () => void,
    signOut: () => Promise<void>
    switchBranch: (branch: Branch) => Promise<void>
}

export const createAuthSlice: StateCreator<AuthSliceType> = (set, get) => ({
    loginRequest: getRememberedCredentials(),

    step: "credentials",
    pendingLogin: null,
    branches: [],

    isLoging: false,
    isSelectingBranch: false,
    isSwitchingBranch: false,

    sendCredentials: async (request: LoginForm) => {
        set({
            isLoging: true,
            pendingLogin: null,
            branches: [],
            loginRequest: {
                email: request.email,
                password: "",
                remember: request.remember,
            },
        });

        try {
            const { email, password, remember } = request
            const { success, message, data } = await login({ email, password });

            if (!success) return { success, message }

            const { nextAction, user, token } = data

            if (nextAction === "CHANGE_PASSWORD") {
                if (!token?.passwordChangeToken) {
                    throw new Error("No se recibió el token de cambio de contraseña.");
                }

                set({
                    step: "changePassword",
                    pendingLogin: data,
                });

                return { success: true, message };
            }

            if (nextAction === "REQUEST_TEMP_PASSWORD") {
                set({
                    step: "requestTempPassword",
                    pendingLogin: null,
                });

                return { success: true, message };
            }

            if (!user || !token) {
                throw new Error("La respuesta de autenticación está incompleta.");
            }

            const branchCount = user.gymBranches.length;
            if (branchCount === 1 && nextAction === "AUTHORIZED") {
                const { gymBranches, ...sessionUser } = user;
                const branch = gymBranches[0];

                const userSession: Session = {
                    user: {
                        ...sessionUser,
                        branchId: branch.branchId,
                        branchName: branch.branchName,
                        role: branch.role,
                        hasMultipleBranches: gymBranches.length > 1,
                    },
                    token,
                };

                saveSession(userSession);

                if (remember) saveCredentials(request);
                else clearCredentials();

                set({
                    step: "authenticated",
                    pendingLogin: null,
                    branches: [],
                    loginRequest: {
                        email: remember ? email : "",
                        password: "",
                        remember,
                    },
                });

                return { success: true, message };
            }

            if (branchCount > 1 && nextAction === "SELECT_BRANCH") {
                set({
                    step: "branch",
                    branches: user.gymBranches,
                    loginRequest: {
                        email,
                        password: "",
                        remember,
                    },
                    pendingLogin: { ...data }
                })
                return { success, message }
            }

            return { success: false, message }

        } finally {
            set({ isLoging: false })
        }
    },
    selectBranch: async (branch: GymBranchAuth) => {
        set({ isSelectingBranch: true })
        try {
            const { branchId } = branch
            const { pendingLogin, loginRequest } = get()
            if (!pendingLogin) return { success: false, message: "No hay un inicio de sesión pendiente." }

            if (!pendingLogin?.user || !pendingLogin.token?.selectionToken) {
                throw new Error("No hay una selección de sede pendiente válida.");
            }

            const { token, user } = pendingLogin
            if (!token.selectionToken) return { success: false, message: "No hay un token de selección de sede disponible." }

            const { success, message, data } = await selectBranch(branchId, token.selectionToken)

            if (!success) return { success, message }

            const { gymBranches, ...sessionUser } = user;

            const selectedBranch = pendingLogin.user?.gymBranches.find(item => item.branchId === branch.branchId)
            if (selectedBranch == undefined) return { success: false, message: "No se encontró sede seleccionada." }

            const userSession: Session = {
                user: {
                    ...sessionUser,
                    branchId: selectedBranch.branchId,
                    branchName: selectedBranch?.branchName,
                    role: selectedBranch?.role,
                    hasMultipleBranches: gymBranches.length > 1,
                },
                token: data
            }
            saveSession(userSession)

            if (loginRequest.remember) saveCredentials(loginRequest)
            else clearCredentials();

            set({
                step: "authenticated",
                pendingLogin: null,
                branches: [],
                loginRequest: {
                    email: loginRequest.remember ? loginRequest.email : "",
                    password: "",
                    remember: loginRequest.remember,
                },
            });

            return { success, message }
        } finally {
            set({ isSelectingBranch: false })
        }
    },
    goBackStep: () => {
        if (get().isSelectingBranch) return;

        set({
            step: "credentials",
            pendingLogin: null,
            branches: [],
        });
    },
    signOut: async () => {
        try {
            await logout();
        } finally {
            clearSession();

            set({
                step: "credentials",
                pendingLogin: null,
                branches: [],
                isLoging: false,
                isSelectingBranch: false,
                loginRequest: getRememberedCredentials(),
            });
        }
    },
    switchBranch: async (branch: Branch) => {
        if (get().isSwitchingBranch) {
            throw new Error("Ya hay un cambio de sede en proceso.");
        }

        const initialSession = readSession();

        if (!initialSession?.token.token) {
            throw new Error("No hay una sesión activa.");
        }

        if (branch.gymId !== initialSession.user.gymId) {
            throw new Error("La sede no pertenece al gimnasio actual.");
        }

        if (branch.branchId === initialSession.user.branchId) {
            return;
        }

        const generation = getSessionGeneration();

        set({ isSwitchingBranch: true });

        try {
            const response = await switchBranchService(branch.branchId);

            if (!response.success)
                throw new Error(response.message);

            if (generation !== getSessionGeneration())
                throw new Error("La sesión cambió durante la operación.");

            const currentSession = readSession();

            if (!currentSession)
                throw new Error("La sesión ya no está disponible.");

            const res = response.data;

            if(res.gymId !== currentSession.user.gymId || res.branchId !== branch.branchId)
                throw new Error("La API devolvió un contexto de sede diferente al solicitando.")

            if (!res.token)
                throw new Error("La API no devolvió un token de acceso para la nueva sede.");

            const refreshToken = currentSession.token.refreshToken;

            if (!refreshToken)
                throw new Error("No hay un refresh token disponible.");

            const nextSession: Session = {
                user: {
                    ...currentSession.user,
                    gymId: res.gymId,
                    branchId: res.branchId,
                    branchName: branch.branchName,
                    role: res.role,
                },
                token: {
                    token: res.token,
                    refreshToken,
                    selectionToken: null,
                    passwordChangeToken: null,
                    expiresAt: res.expiresAt,
                },
            };

            saveSession(nextSession);

            set({
                step: "authenticated",
                pendingLogin: null,
                branches: [],
            });

            // Aquí debes limpiar los datos de otros stores
            // que correspondan a la sede anterior.
        } finally {
            set({ isSwitchingBranch: false });
        }
    },
})