import {Github,Linkedin,Instagram,Mail} from 'lucide-react';
// Replace the YOUR_* placeholders with your real details.
export const contact={email:'YOUR_EMAIL',whatsapp:'YOUR_WHATSAPP_NUMBER',location:'Nepal'};
export const socials=[
{label:'GitHub',icon:Github,href:'https://github.com/YOUR_GITHUB'},
{label:'LinkedIn',icon:Linkedin,href:'https://linkedin.com/in/YOUR_LINKEDIN'},
{label:'Instagram',icon:Instagram,href:'https://instagram.com/YOUR_INSTAGRAM'},
{label:'Email',icon:Mail,href:`mailto:${contact.email}`}];
