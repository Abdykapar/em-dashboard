/* eslint-disable @typescript-eslint/no-explicit-any */
import { createContext, useContext } from "react";

type ContextType = {
  value: any;
  setValue: React.Dispatch<React.SetStateAction<any>>;
} | null;

const SinglePageContext = createContext<ContextType>(null);

export default SinglePageContext;

export const useSinglePageContext = () => useContext(SinglePageContext);
