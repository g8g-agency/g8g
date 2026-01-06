import React from "react";
import { motion } from "framer-motion";
import ProductDesignStickyScroll from "@/components/ProductDesignStickyScroll";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const ProductDesign = () => {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-foreground font-sans">
            <Navigation />

            <ProductDesignStickyScroll />

            <Footer />
        </div>
    );
};

export default ProductDesign;
