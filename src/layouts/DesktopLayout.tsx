import AppRoutes from "../AppRoutes";
import Navigation from "@/components/Navigation";
// We will import 3D stuff here locally so it gets bundled into the vendor-3d chunk
// But only once the user actually adds their 3D code. 
// For now, this serves as the splitting point.

// Example of 3D imports that would trigger the split:
// import { Canvas } from "@react-three/fiber";
// import * as THREE from "three";
// import { gsap } from "gsap";

const DesktopLayout = () => {
    return (
        <div className="desktop-layout relative min-h-screen">
            <Navigation />
            {/* 3D Background Container - Future Home of Canvas */}
            <div id="canvas-container" className="fixed inset-0 z-0 pointer-events-none">
                {/* <Canvas> ... </Canvas> */}
            </div>

            {/* Main Content */}
            <div className="relative z-10">
                <AppRoutes />
            </div>
        </div>
    );
};

export default DesktopLayout;
