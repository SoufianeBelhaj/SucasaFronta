import { LogementService } from "../api/LogementService";

export const deleteLogementMutation = () => ({
    mutationFn: async (id: number) => {
        return LogementService.deleteListing(id);
    },
});
