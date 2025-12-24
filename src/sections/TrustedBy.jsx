import { motion } from 'framer-motion';

const TrustedBy = () => {
    return (
        <>
            {/* Heading with fade-in */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-[14px] text-gray-200 text-center mt-20 "
            >
                Trusted by the world's most innovative teams
            </motion.div>

            {/* Logo grid with staggered animation */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
                className="mx-20 my-20 grid grid-cols-[250px_250px_250px_250px] flex items-center justify-center gap-4"
            >
                {["./Box.png", "Box2.png", "Box3.png", "Box4.png", "Box5.png", "Box6.png", "Box7.png", "Box8.png"].map((item, index) => (
                    <motion.img
                        key={index}
                        src={item}
                        alt={`box-${index + 1}`}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                ))}
            </motion.div>
        </>
    );
};

export default TrustedBy;