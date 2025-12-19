import { userService } from "../api/userService";

export const userByIdQuery = (userId: number | null | undefined) => ({
    queryKey: ['userinfo', userId],
    queryFn: async () => userService.getUserById(userId),
});