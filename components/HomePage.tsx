import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles, Heart, Star, Award, Users, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1664549760921-2198b054a592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBiZWF1dHklMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzYzMzkzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Spa beauty treatment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center text-white px-4">
            <motion.h1 
              className="text-5xl md:text-6xl mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Beauty & Wellness
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Experience the art of beauty and relaxation in our serene sanctuary
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                onClick={() => onNavigate("contact")}
                size="lg"
                className="bg-primary hover:bg-primary/90"
              >
                Book Your Appointment
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative h-[500px] rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGludGVyaW9yfGVufDF8fHx8MTc2MzMyMjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Beauty salon interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-lg shadow-xl">
                  <div className="text-4xl mb-2">10+</div>
                  <div className="text-sm opacity-90">Years Experience</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl mb-6">About Glow by Grace</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Welcome to Glow by Grace, where beauty meets tranquility. Founded with a passion for 
                enhancing natural beauty and promoting wellness, we offer a luxurious escape from the 
                everyday hustle.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our experienced team of beauty professionals is dedicated to providing personalized 
                treatments using premium products and the latest techniques. Every service is tailored 
                to your unique needs, ensuring you leave feeling refreshed, rejuvenated, and radiant.
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-14 h-14 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">Certified Professionals</div>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">1000+ Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">Flexible Hours</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Indulge in our curated selection of treatments designed to rejuvenate your body and soul
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              className="text-center group"
              variants={fadeInUp}
            >
              <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl mb-4">Facials</h3>
              <p className="text-muted-foreground">
                Customized facial treatments tailored to your skin's unique needs
              </p>
            </motion.div>

            <motion.div 
              className="text-center group"
              variants={fadeInUp}
            >
              <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl mb-4">Massage</h3>
              <p className="text-muted-foreground">
                Therapeutic massage to relieve tension and promote wellness
              </p>
            </motion.div>

            <motion.div 
              className="text-center group"
              variants={fadeInUp}
            >
              <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <Star className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl mb-4">Beauty Treatments</h3>
              <p className="text-muted-foreground">
                Premium beauty services to enhance your natural radiance
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              className="relative h-[400px] overflow-hidden rounded-lg"
              variants={fadeInUp}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1714176774596-45946a7325fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMG1hc3NhZ2V8ZW58MXx8fHwxNzYzMzkzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Skincare massage"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
            <motion.div 
              className="relative h-[400px] overflow-hidden rounded-lg"
              variants={fadeInUp}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1664549760921-2198b054a592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBiZWF1dHklMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzYzMzkzNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Facial treatment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 bg-primary text-white">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl mb-6">Ready to Transform Your Look?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your appointment today and experience the difference
          </p>
          <Button
            onClick={() => onNavigate("contact")}
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90"
          >
            Contact Us
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
