import { userService } from "../api/userService";

export const userInfosQuery = () => ({
    queryKey: ['user'],
    queryFn: async () => userService.getUser(),
});