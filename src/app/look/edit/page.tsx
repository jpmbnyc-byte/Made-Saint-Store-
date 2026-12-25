import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { StyleEdit } from "@/components/look/style-edit";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
export const metadata: Metadata = {title:"The Edit | MADE SAiNT",description:"Compose a personal look or capsule from the MADE SAiNT collection."};
export default function EditPage(){
 return <div className="min-h-screen bg-[#f3ede4]"><SiteHeader active="pieces"/><main><StyleEdit catalogue={stylingCatalogue()}/></main><SiteFooter/></div>;
}
