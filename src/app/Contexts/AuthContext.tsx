'use client';

import { createContext,ReactNode,useContext } from "react"

interface AuthContextProps{
    apiRequest:({method, params, url}:ApiRequestTypes)=>any;
}


interface ApiRequestTypes {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'; // Define acceptable methods
  params?: object; // params are optional, especially for GET requests
  url: string;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export default function AuthContextProvider({ children }: { children: ReactNode }){

    const apiRequest = async({method,params,url}:ApiRequestTypes)=>{

    }
    return(
         <AuthContext.Provider 
         value={{
            apiRequest,
            }}>
            {children}
         </AuthContext.Provider>
    )
}


export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error( 
      'useAuthContext must be used within an AuthContextProvider'
    );
  }
  return context;
};