'use client';
import { type FormEvent, useState } from 'react';

const Footer = () => {
  const [, setOpenPopUp] = useState(false);

  const handleNewsLetterData = (e: FormEvent) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const formData = new FormData(target);
    const clientEmail = formData.get('newsletter_email');
    console.log(clientEmail);
    setOpenPopUp(true);
    target.reset();
    if (setOpenPopUp) {
      setTimeout(() => {
        setOpenPopUp(false);
      }, 2000);
    }
  };

  return (
    <>
      <div className='relative h-full sm:pt-14 pt-8 bg-[#f7f7f7] text-black'>
        <div className='sm:container px-4 mx-auto'>
          <div className='md:flex justify-between w-full'>
            <div>
              <h1 className='md:text-4xl text-2xl font-semibold'>
                Let&apos;s do great work together
              </h1>
              <div className='pt-2 pb-6 md:w-99'>
                <p className='md:text-2xl text-xl py-4'>
                  Sign up for our newsletter*
                </p>
                <div className='hover-button relative bg-black flex justify-between items-center border-2 overflow-hidden border-black rounded-full text-white hover:text-black md:text-2xl'>
                  <form
                    onSubmit={(e) => handleNewsLetterData(e)}
                    className='relative z-2 grid grid-cols-6 w-full h-full'
                  >
                    <input
                      type='email'
                      name='newsletter_email'
                      className='border-none bg-transparent py-3 px-6 col-span-5 outline-none'
                      placeholder='Your Email * '
                    />
                    <button
                      type='submit'
                      className='cursor-pointer w-full hover:bg-[#73bfc4] bg-white text-white h-full col-span-1 flex items-center justify-center'
                    >
                      <svg
                        width='15'
                        height='15'
                        viewBox='0 0 15 15'
                        fill='none'
                        className='w-6 h-6'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z'
                          fill='#000'
                          fillRule='evenodd'
                          clipRule='evenodd'
                        />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>
            </div>
            <div className='flex gap-10'>
              <ul>
                <li className='text-2xl pb-2 text-black font-semibold'>
                  SITEMAP
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a href='#home'>Home</a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a href='#about'>About</a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a href='#skills'>Skills</a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a href='#projects'>Projects</a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a href='#home'>Say Hello</a>
                </li>
              </ul>
              <ul>
                <li className='text-2xl pb-2 text-black font-semibold'>
                  SOCIAL
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a
                    href='https://github.com/channy143'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline'
                  >
                    GitHub
                  </a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a
                    href='https://www.instagram.com/sallynas143/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline'
                  >
                    Instagram
                  </a>
                </li>
                <li className='text-xl font-medium hover:text-[#73bfc4] transition-colors'>
                  <a
                    href='https://web.facebook.com/christian.salinas.958287'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline'
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-y-2 py-2 border-neutral-200 overflow-hidden'>
            <div
              className='w-full text-center text-[15vw] sm:text-[12vw] md:text-[25vw] font-bold leading-none tracking-wider text-[#ff810a]'
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              CHANSITE
            </div>
          </div>
          <div className='flex md:flex-row flex-col-reverse gap-3 justify-between py-2'>
            <span className='font-medium'>
              &copy; {new Date().getFullYear()} ChanSite. All Rights Reserved.
            </span>
            <a href='#' className='font-semibold hover:text-[#73bfc4] transition-colors'>
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
