interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

/** Type - User List **/
export interface GetUserListQueryParams {
  page?: number;
  count?: number;
}
export interface GetUserListError {
  errors: {
    status: number;
    title: string;
  }[];
}
export interface GetUserListResponse {
  users: User[];
  pagination: {
    page: number;
    count: number;
    total: number;
  };
}

/** Type - User Detail **/
export interface GetUserDetailError {
  errors: {
    status: number;
    title: string;
  }[];
}
export interface GetUserDetailResponse {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}

/** Type - User Create **/
export interface CreateUserRequest {
  name: string;
  email: string;
}
export interface CreateUserError {
  errors: {
    status: number;
    title: string;
  }[];
}
export type CreateUserResponse = User;

/** Type - User Me **/
export interface GetCurrentUserResponse {
  id: number;
  email: string;
  name: string;
  // createdAt: string;
}

export interface GetCurrentUserError {
  errors: {
    status: number;
    title: string;
  }[];
}
