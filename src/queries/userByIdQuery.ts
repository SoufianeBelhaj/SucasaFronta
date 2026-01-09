import { userService } from "../api/userService";

export const userByIdQuery = (userId: number | null | undefined) => ({
    queryKey: ['user', userId],
    queryFn: async () => userService.getUserById(userId),
});