import Image from 'next/image';
import React from 'react';
const Banner = () => {
  return (
    <section className='py-12 max-w-7xl'>
      <div className='sm:flex sm:flex-row gap-5 items-center justify-between md:gap-10'>
        <div>
            <Image src= "/banner1.avif" alt='bannerImage' width={1200} height={500}/>
        </div>
        <div>
            <h2>this is BannerOne</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et tempora ullam odio incidunt tenetur, voluptate consequatur temporibus dolore. Porro modi nam provident officiis, vero error explicabo, nisi beatae veniam placeat tempora culpa! Iusto obcaecati, placeat minus vel temporibus enim, alias tempore, veniam mollitia iure veritatis ipsa. Neque voluptate deserunt error officiis, sint at distinctio quia incidunt tenetur beatae vitae necessitatibus?</p>
        </div>
      </div>
    </section>
  )
}

export default Banner
