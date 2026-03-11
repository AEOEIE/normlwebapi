import { UserDTO } from './UserDTO';
export interface LoginResponseDTO {
  token: string;
  user: UserDTO;
}
