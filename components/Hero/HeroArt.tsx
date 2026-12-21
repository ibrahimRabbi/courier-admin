// PLACEHOLDER illustration for the hero's right side.
// To use your real image, replace the contents of this component with:
//
//   import Image from "next/image";
//   <Image src="/images/hero.png" alt="Parcel on its way" width={480} height={440} priority />
//
// and put hero.png in /public/images/.

import Image from "next/image";

export default function HeroArt() {
  return (
    <div>
      <Image src="https://res.cloudinary.com/dymnrefpr/image/upload/v1796537772/qaaq8x8ncau677vxuxjb.png" alt="Parcel on its way" width={480} height={440} priority />
    </div>
  );
}
