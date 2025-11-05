import { motion } from 'framer-motion';
import bpiImage from '@assets/giftSection_1762343473537.jpg';
import bdoImage from '@assets/giftSection2_1762343473538.jpg';
import ohSnapBgImage from '@assets/prenup5_1762343590785.jpg';
import giftBgImage from '@assets/prenup6_1762343590786.jpg';

const HashtagGiftsSection = () => {
  return (
    <motion.section 
      id="hashtag-gifts" 
      className="section-pastel-blue py-16 px-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Oh Snap! Section with Background Image */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        >
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={ohSnapBgImage} 
              alt="Oh Snap Background" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="flex justify-center px-6">
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-2xl w-full shadow-2xl -mt-[200px] md:-mt-[220px] relative z-10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h2 
                className="font-display italic text-[#333333] mb-6 text-4xl md:text-5xl text-center"
                data-testid="text-ohsnap-title"
              >
                Oh Snap!
              </h2>
              
              <p 
                className="text-base md:text-lg text-[#666666] leading-relaxed text-center"
                data-testid="text-social-message"
              >
                We'd love to see the beautiful moments you capture on our special day!
                <br /><br />
                Kindly mention us on our social media accounts when you share photos and videos from the celebration.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Gift Guide Section with Background Image */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
        >
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={giftBgImage} 
              alt="Gift Guide Background" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="flex justify-center px-6">
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-2xl w-full shadow-2xl -mt-[200px] md:-mt-[220px] relative z-10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <h2 
                className="font-display italic text-[#333333] mb-6 text-4xl md:text-5xl text-center"
                data-testid="text-gifts-title"
              >
                Gift Guide
              </h2>
              
              <p 
                className="text-base md:text-lg text-[#666666] leading-relaxed text-center"
                data-testid="text-gifts-message"
              >
                Your presence is the greatest gift we could ever receive.
                <br /><br />
                Should you wish to extend your generosity, a token of love and support toward our future together would be deeply appreciated.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Payment QR Codes Section - Separate */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto px-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <img 
              src={bpiImage} 
              alt="BPI Wedding Account" 
              className="w-full h-auto rounded-lg"
              data-testid="img-bpi-payment"
            />
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-6 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <img 
              src={bdoImage} 
              alt="BDO Wedding Account" 
              className="w-full h-auto rounded-lg"
              data-testid="img-bdo-payment"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HashtagGiftsSection;
