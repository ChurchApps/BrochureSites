import { LanguageProvider } from "@/context/LanguageContext";
import Index from "@/pages/Index";

// Keep the English canonical accessible even when the browser prefers another language.
const RootHome = () => (
  <LanguageProvider>
    <Index />
  </LanguageProvider>
);

export default RootHome;
