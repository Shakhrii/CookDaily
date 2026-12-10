import { useGetRecipeQuery } from "@/api/recipesApi";
import { CardDetail } from "@/components/CardDetail";
import { Loader } from "@/components/Loader";
import { useParams } from "react-router";

export default function RecipePage() {
  const { id } = useParams();          
  const { data, isLoading, isFetching } = useGetRecipeQuery({
    id: Number(id),
  });

  
  console.log({ isLoading, isFetching, data });

  if (isFetching || !data) return <Loader />;

  return <CardDetail {...data} />;

} 