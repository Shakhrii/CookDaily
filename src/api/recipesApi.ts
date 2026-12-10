import type { Recipe, RecipeParams, RecipesParams, RecipesResponse } from "@/types/recipes";
import { baseApi } from "./baseApi";

export const recipesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecipes: builder.query<RecipesResponse, RecipesParams>({
      query: ({ limit, skip, q, filter }) =>
        q
          ? { url: "/recipes/search", params: { q, limit, skip } }
          : filter ? { url: `recipes/meal-type/${filter}`, params: {limit, skip } }: { url: "/recipes", params: { limit, skip } },
    }),
    getRecipe: builder.query<Recipe, RecipeParams>({
      query: ({ id }) => `recipes/${id}`
    }),
  }),
});

export const { useGetRecipesQuery, useGetRecipeQuery } = recipesApi;