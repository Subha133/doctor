import { Stethoscope } from "lucide-react";
import data from "@/data/websiteData.json";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2 text-foreground font-serif">
        <Stethoscope className="w-5 h-5 text-primary" />
        {data.doctor.name}
      </div>
      <p>© {new Date().getFullYear()} All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
