import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../mock';
import { Clock, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  return (
    <div className="blog-page">
      {/* Hero */}
      <section className="section-padding bg-[var(--bg-subtle)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="hero-large mb-6">Блог</h1>
            <p className="body-large text-[var(--text-secondary)]">
              Корисні статті про стоматологію, догляд за зубами та новини клініки.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {blogPosts[0] && (
        <section className="section-padding-small bg-white">
          <div className="container-custom">
            <Link to={`/blog/${blogPosts[0].id}`} className="group">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="badge mb-4">{blogPosts[0].category}</span>
                  <h2 className="heading-1 mb-4 group-hover:text-[var(--interactive-base)] transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="body-large text-[var(--text-secondary)] mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-6 body-small text-[var(--text-light)] mb-6">
                    <span className="flex items-center gap-2">
                      <Clock size={16} />
                      {blogPosts[0].readTime}
                    </span>
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--interactive-base)] font-medium">
                    Читати далі
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <div className="overflow-hidden mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="badge mb-2">{post.category}</span>
                <h3 className="heading-3 mb-2 group-hover:text-[var(--interactive-base)] transition-colors">
                  {post.title}
                </h3>
                <p className="body-regular text-[var(--text-secondary)] mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 body-small text-[var(--text-light)]">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-[var(--interactive-base)] text-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-1 mb-6">Підпишіться на розсилку</h2>
            <p className="body-large mb-8">
              Отримуйте корисні статті та спеціальні пропозиції на вашу пошту
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Ваша електронна пошта"
                className="form-input flex-1 text-[var(--text-primary)]"
              />
              <button className="btn-primary bg-white text-[var(--interactive-base)] border-white hover:bg-[var(--bg-secondary)]">
                Підписатися
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;