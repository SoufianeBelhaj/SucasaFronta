import { userService } from "../api/userService";

export const userInfosQuery = () => ({
    queryKey: ['userinfo'],
    queryFn: async () => userService.getUser(),
});