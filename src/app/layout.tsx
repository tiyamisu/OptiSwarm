import type { Metadata } from 'next'; import './globals.css';
export const metadata:Metadata={title:'OptiSwarm — Emergency Water Distribution Network Planning',description:'A visual comparison of Artificial Bee Colony and Particle Swarm Optimization for emergency water station placement.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

