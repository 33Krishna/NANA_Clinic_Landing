import Signia from '/images/Brands/Signia.jpg'
import Oticon from '/images/Brands/Oticon.jpg'
import Phonak from '/images/Brands/Phonak.jpg'
import ReSound from '/images/Brands/ReSound.jpg'
import Unitron from '/images/Brands/Unitron.jpg'
import Widex from '/images/Brands/Widex.jpg'
import AuthorisedPartner from '/images/Brands/AuthorisedPartner.png'


const BrandSlider = () => {
  return (
    <section className="bg-white dark:bg-gray-900">
    <div className="py-8 lg:py-16 mx-auto max-w-screen-xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-clinic-accent mb-8 reveal">
          Our Manufacturing {' '}
          <span className="text-clinic-primary">Partners</span>
        </h2>
        
        {/* Authorised Partner Image */}
        <div className="text-center mb-8 reveal" style={{ transitionDelay: "200ms" }}>
          <img
            src={AuthorisedPartner}
            alt="Authorised Partner"
            className="max-w-xs mx-auto"
          />
        </div>
        <div className="grid grid-cols-2 gap-8 text-gray-500 sm:gap-12 md:grid-cols-3 lg:grid-cols-6 md:items-center dark:text-gray-400">
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={Signia} alt="Signia digital hearing aids logo - NANA Speech & Hearing Clinic Bhubaneswar" className="md:h-14 md:w-auto md:object-contain" />
            </a>
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={Phonak} alt="Phonak hearing aids logo - NANA Speech & Hearing Clinic Bhubaneswar" className="md:h-14 md:w-auto md:object-contain" />
            </a>
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={ReSound} alt="ReSound Bluetooth hearing aids logo - NANA Speech & Hearing Clinic Odisha" className="md:h-14 md:w-auto md:object-contain" />
            </a>
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={Unitron} alt="Unitron rechargeable hearing aids logo - NANA Speech & Hearing Clinic Cuttack" className="md:h-14 md:w-auto md:object-contain" />
            </a>
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={Widex} alt="Widex hearing aids logo - NANA Speech & Hearing Clinic Jajpur" className="md:h-14 md:w-auto md:object-contain" />
            </a>
            <a href="#" className="flex justify-center items-center md:p-3 md:rounded-xl md:hover:bg-clinic-secondary/60 md:transition-all">
                <img src={Oticon} alt="Oticon digital hearing aids logo - NANA Speech & Hearing Clinic Odisha" className="md:h-14 md:w-auto md:object-contain" />
            </a>
        </div>
    </div>
</section>
  );
};

export default BrandSlider;