import { ArrowUp } from "lucide-react";


export const FooterSection = () => {
    return (
        <footer className="py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center">
            <p className="text-muted-foreground text-sm">
                &copy; {new Date().getFullYear()} Smruti.co. All rights reserved.
        </p>

       <a href="#"
       className="hover:bg-primary/10 p-2 rounded-full text-primary transition-colors">
        <ArrowUp size={20}/>
       </a>
        </footer>
    );
}