import React from 'react';
import LogoIcon from './LogoIcon';
import { FaFacebookF } from 'react-icons/fa'
import { FaLinkedinIn } from 'react-icons/fa'
import { AiOutlineYoutube } from 'react-icons/ai'

const Text = () => {
    return (
      <section className="md:flex justify-between">
        <div className="space-y-6.5 md:w-1/2 ">
          <h1 className="text-2xl font-bold">
            A podcast for makers and entrepreneurs
          </h1>
          <p className="">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis
            est et expedita distinctio. Nam libero tempore, cum soluta nobis est
            eligendi optio cumque nihil impedit quo minus id quod maxime placeat
            facere possimus, omnis voluptas assumenda est, omnis dolor
            repellendus.
          </p>
          <h1 className="text-2xl font-bold">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black
          </h1>
          <p className="">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga.
          </p>
          <ol className="font-bold">
            <li>we both celebrate and challenge</li>
            <li>the culture around us as we orient our lives around Jesus</li>
            <li>we want to help you take that next step</li>
          </ol>
          <p className="">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga.
          </p>
          <div className="md:flex justify-between">
            <div className="">
              <img src="./women.png" alt="" className="" />
              <h1 className="">Eve Madien</h1>
              <h1 className="">Producer & Art Director</h1>
              <div className="flex gap-2  ">
                <FaFacebookF></FaFacebookF>
                <FaLinkedinIn></FaLinkedinIn>
                <AiOutlineYoutube></AiOutlineYoutube>
              </div>
            </div>
            <div className="w-1/2">
              <p className="">
                Recusandae ea placeat sit rerum quidem enim sed. Voluptas aut
                adipisci autem in sint. Doloremque omnis dolor fuga consectetur
                commodi repellendus molestiae voluptatibus dolorum. Non quae est
                velit.
              </p>
            </div>
          </div>
        </div>
        <div className="">
          <LogoIcon></LogoIcon>
        </div>
      </section>
    )
};

export default Text;