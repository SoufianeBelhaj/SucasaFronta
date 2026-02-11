import { UtilisateurService } from "../api/UtilisateurService";

export const UtilisateurInfosQuery = () => ({
    queryKey: ['user'] as const,
    queryFn: async () => UtilisateurService.getUser(),
});

