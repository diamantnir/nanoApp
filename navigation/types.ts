export type TutorialWatchParams = {
  _id?: string;
  name?: string;
  brandId?: { name?: string };
  video?: string;
  images?: string[];
  imageLinks?: string[];
  description?: string;
  features?: string[];
  year?: number;
  model?: string;
};

export type RootStackParamList = {
  Onboarding: undefined;
  SelectBrand: undefined;
  SelectWatch: { selectedBrandIds?: string[] };
  Purchase: undefined;
  LoginEmail: undefined;
  LoginOtp: { email: string };
  SignupFlow: undefined;
  Home: undefined;
  Profile: undefined;
  EditProfile: undefined;
  Value: undefined;
  Tutorials: undefined;
  Tutorial: {
    selectedWatch?: TutorialWatchParams;
    videoUrl?: string;
    watchName?: string;
    brandName?: string;
  };
  Protect: undefined;
  Terms: undefined;
  Privacy: undefined;
  MapDark: undefined;
  MapLight: undefined;
};
