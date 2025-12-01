import { Text } from "react-native";
import { LOVE_LANGUAGES } from "../constants/loveLanguages";

export const getCategoryByIdOrDefault = (categoryId) => {
  return (
    Object.values(LOVE_LANGUAGES).find((lang) => lang.id === categoryId) ||
    LOVE_LANGUAGES.WORDS
  );
};
