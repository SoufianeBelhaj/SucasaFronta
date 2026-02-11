import { UtilisateurService } from "../api/UtilisateurService";

export const UtilisateurByIdQuery = (userId: number) => ({
    queryKey: ['user', userId] as const,
    queryFn: async () => UtilisateurService.getUserById(userId),
});
