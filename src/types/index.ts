export interface IUser {
  id: number;
  email: string;
  name: string;
}

export interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface IAuthState {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface IProductsState {
  items: IProduct[];
  isLoading: boolean;
  error: string | null;
}