import AuthContextProvider from "./Contexts/AuthContext";
import ThemeContextProvider from "./Contexts/ThemeContext";
import ClientLayout from "./Layout/ClientLayout";

export default function Home() {
  return (
   <AuthContextProvider>
    <ThemeContextProvider>
      <ClientLayout>
        <>
          
        </>
      </ClientLayout>
    </ThemeContextProvider>
   </AuthContextProvider>
  );
}
