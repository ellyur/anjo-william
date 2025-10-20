import { motion } from 'framer-motion';

const EntourageSection = () => {
  return (
    <motion.section 
      id="entourage" 
      className="py-12 px-4 relative overflow-hidden"
      style={{ backgroundColor: 'hsl(345, 40%, 97%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 8.5 }}
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          className="text-4xl md:text-5xl font-display italic text-primary mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 8.5 }}
          data-testid="heading-entourage"
        >
          Entourage
        </motion.h2>

        <motion.div 
          className="space-y-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 8.8 }}
        >
          {/* Parents - MEN LEFT, WOMEN RIGHT */}
          <div>
            <h3 className="font-display italic text-lg text-primary mb-4" data-testid="heading-parents">Parents</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-0.5">
              <p className="text-primary/80 font-normal italic text-xs">Jolly N. Perico</p>
              <p className="text-primary/80 font-normal italic text-xs">Renato M. Tatlonghari</p>
              <p className="text-primary/80 font-normal italic text-xs">Arlene Perico</p>
              <p className="text-primary/80 font-normal italic text-xs">Leslie M. Tatlonghari</p>
            </div>
          </div>

          {/* Grand Parent */}
          <div data-testid="section-grandparent">
            <h3 className="font-display italic text-lg text-primary mb-2">Grand Parent</h3>
            <p className="text-primary/80 font-normal italic text-xs">Teresita T. Añonuevo</p>
          </div>

          {/* Principal Sponsors - MEN LEFT, WOMEN RIGHT */}
          <div>
            <h3 className="font-display italic text-lg text-primary mb-4" data-testid="heading-principal-sponsors">Principal Sponsors</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 md:gap-x-8">
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Atty. Hernando B. Perez</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Prof. Mariflor J. Gatchalian, RPsy</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mr. Adriano T. Anonuevo Jr.</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Lina B. Anonuevo</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Gerald G. Alday</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Rosvilinda M. Ozaeta</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Ret. Pltcol. Ruben N. Perico</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Lovelyn T. Matienzo</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Hon. Rosendo R. Eguia</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Mary Grace L. Eguia</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Roberto B. Rodriguez</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Nympha H. Rodriguez</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Jesus V. Fernandez</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Dr. Maria Rowena P. Fernandez</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mr. Ruel M. Jabal</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Arlene G. Jabal</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Hon. Atty. Galeleo P. Angeles</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Nellie S. Anonuevo</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mr. Illuminado A. Soriano III</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Eva G. Soriano</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mr. Larry H. Valencia</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Arissa U. Navidad</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mr. Alex N. Latorre</p>
              <p className="text-primary/80 font-normal italic text-[10px] md:text-xs leading-tight">Mrs. Ana Rowena D. De Villa</p>
            </div>
          </div>

          {/* Best Man & Maid of Honor - MEN LEFT, WOMEN RIGHT */}
          <div className="grid grid-cols-2 gap-8">
            <div data-testid="section-best-man">
              <h4 className="font-display italic text-sm text-primary mb-2">Best Man</h4>
              <p className="text-primary/80 font-normal italic text-xs">Jose Lorenzo B. Añonuevo</p>
            </div>
            <div data-testid="section-maid-honor">
              <h4 className="font-display italic text-sm text-primary mb-2">Maid of Honor</h4>
              <p className="text-primary/80 font-normal italic text-xs">Sharlene A. Perico</p>
            </div>
          </div>

          {/* Secondary Sponsors - 3 COLUMNS */}
          <div>
            <div className="grid grid-cols-3 gap-6">
              <div data-testid="section-candle">
                <h4 className="font-semibold italic text-xs text-primary mb-1">Candle</h4>
                <p className="text-primary/80 font-normal italic text-xs">Donard E. Paquit</p>
                <p className="text-primary/80 font-normal italic text-xs">Gemma V. Manalo</p>
              </div>
              <div data-testid="section-veil">
                <h4 className="font-semibold italic text-xs text-primary mb-1">Veil</h4>
                <p className="text-primary/80 font-normal italic text-xs">Alex Fidel R. Diaz II</p>
                <p className="text-primary/80 font-normal italic text-xs">Lea Marie M. Tatlonghari</p>
              </div>
              <div data-testid="section-cord">
                <h4 className="font-semibold italic text-xs text-primary mb-1">Cord</h4>
                <p className="text-primary/80 font-normal italic text-xs">Hennessy Dy Casaclang</p>
                <p className="text-primary/80 font-normal italic text-xs">Adria Karla A. Casaclang</p>
              </div>
            </div>
          </div>

          {/* Groomsmen & Bridesmaids - MEN LEFT, WOMEN RIGHT */}
          <div className="grid grid-cols-2 gap-8">
            <div data-testid="section-groomsmen">
              <h4 className="font-display italic text-sm text-primary mb-2">Groomsmen</h4>
              <p className="text-primary/80 font-normal italic text-xs">Anthony J. Lagasca</p>
              <p className="text-primary/80 font-normal italic text-xs">Rene B. Dela Pena</p>
              <p className="text-primary/80 font-normal italic text-xs">Engr. Niño Robin Mar G. Perico</p>
              <p className="text-primary/80 font-normal italic text-xs">Joshua P. Dadis</p>
            </div>
            <div data-testid="section-bridesmaids">
              <h4 className="font-display italic text-sm text-primary mb-2">Bridesmaids</h4>
              <p className="text-primary/80 font-normal italic text-xs">Sarah Mae Motol</p>
              <p className="text-primary/80 font-normal italic text-xs">Kysia G. Perono</p>
              <p className="text-primary/80 font-normal italic text-xs">Renalee M. Tatlonghari</p>
              <p className="text-primary/80 font-normal italic text-xs">Donna Mae A. De Villa</p>
            </div>
          </div>

          {/* Flower Girls */}
          <div data-testid="section-flower-girls">
            <h4 className="font-display italic text-sm text-primary mb-2">Flower Girls</h4>
            <div className="grid grid-cols-2 gap-x-8">
              <p className="text-primary/80 font-normal italic text-xs">Arielle Reina Julia Añonuevo</p>
              <p className="text-primary/80 font-normal italic text-xs">Josel Faith M. Tatlonghari</p>
            </div>
          </div>

          {/* Bearers - 3 COLUMNS */}
          <div className="grid grid-cols-3 gap-6">
            <div data-testid="section-coin-bearer">
              <h4 className="font-semibold italic text-xs text-primary mb-1">Coin Bearer</h4>
              <p className="text-primary/80 font-normal italic text-xs">Gab Antony D. Ramirez</p>
            </div>
            <div data-testid="section-ring-bearer">
              <h4 className="font-semibold italic text-xs text-primary mb-1">Ring Bearer</h4>
              <p className="text-primary/80 font-normal italic text-xs">Rein Vincent M. Tatlonghari</p>
            </div>
            <div data-testid="section-bible-bearer">
              <h4 className="font-semibold italic text-xs text-primary mb-1">Bible Bearer</h4>
              <p className="text-primary/80 font-normal italic text-xs">Marcus Antonio L. Evidente</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EntourageSection;
