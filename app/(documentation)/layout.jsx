import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SidebarNav from "../components/SidebarNav";

export default function DocumentationLayout({ children }) {
  return (
    <>
      <Navbar />
      <ContentLayout>
        <SidebarNav />
        <ContentArticle>{children}</ContentArticle>
      </ContentLayout>
      <Footer />
    </>
  );
}

function ContentLayout({ children }) {
  return (
    <div className='mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 content-start gap-10 px-4 pb-12 pt-12 sm:px-5 md:pt-16 lg:pt-10 md:grid-cols-[13rem_minmax(0,1fr)]'>
      {children}
    </div>
  );
}

function ContentArticle({ children }) {
  return (
    <article className='min-w-0 max-w-3xl wrap-break-word leading-7 text-neutral-300'>
      {children}
    </article>
  );
}
