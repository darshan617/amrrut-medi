import { useState } from "react";
import styles from "./FAQ.module.css";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";

export default function FAQ({ faqs, isLoading, isError }) {
  const [activeCategorySlug, setActiveCategorySlug] = useState("all");
  const [openId, setOpenId] = useState(null);

  const categories = Array.isArray(faqs?.categories) ? faqs.categories : [];
  const activeCategory =
    categories.find((category) => category.slug === activeCategorySlug) ||
    categories[0];
  const categoryFAQs = Array.isArray(activeCategory?.faqs)
    ? activeCategory.faqs
    : [];
  const orderedFAQs =
    activeCategory?.slug === "all"
      ? categoryFAQs
      : categoryFAQs
          .slice()
          .sort((first, second) => first.sort_order - second.sort_order);
  const filteredFAQs =
    activeCategory?.slug === "all" ? orderedFAQs.slice(0, 5) : orderedFAQs;

  const handleCategoryChange = (categorySlug) => {
    setActiveCategorySlug(categorySlug);
    setOpenId(null);
  };

  const handleAccordion = (id) => {
    setOpenId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className={styles.faqSection} id="faq">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-12">
            <div className={styles.faqLeft}>
              <span className="section-title" data-intro>
                <span></span> Here when you need clarity
              </span>
              <h2 className="title">
                Questions Before
                <span>You Begin?</span>
              </h2>
            </div>
          </div>

          <div className="col-lg-8 col-md-12">
            <div className={styles.faqRight}>
              {!isLoading && !isError && categories.length > 0 && (
                <div className={styles.categoryWrapper}>
                  {categories.map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      className={`${styles.categoryBtn} ${
                        activeCategory?.slug === category.slug
                          ? styles.activeCategory
                          : ""
                      }`}
                      onClick={() => handleCategoryChange(category.slug)}
                      aria-pressed={activeCategory?.slug === category.slug}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}

              <div className={styles.faqList} aria-live="polite">
                {isLoading ? (
                  <p className={styles.faqAnswer} role="status">
                    Loading FAQs...
                  </p>
                ) : isError ? (
                  <p className={styles.faqAnswer} role="alert">
                    Unable to load FAQs.
                  </p>
                ) : categories.length === 0 ? (
                  <p className={styles.faqAnswer}>No FAQs available.</p>
                ) : filteredFAQs.length === 0 ? (
                  <p className={styles.faqAnswer}>
                    No FAQs available in this category.
                  </p>
                ) : (
                  filteredFAQs.map((item) => {
                    const itemId = `${item.category_slug}-${item.sort_order}`;
                    const isOpen = openId === itemId;

                    return (
                      <div
                        className={`${styles.faqItem} ${
                          isOpen ? styles.open : ""
                        }`}
                        key={itemId}
                      >
                        <button
                          type="button"
                          className={styles.faqQuestion}
                          onClick={() => handleAccordion(itemId)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${itemId}`}
                        >
                          <span>{item.question}</span>

                          <span className={styles.faqIcon}>
                            {isOpen ? (
                              <FiMinus aria-hidden="true" />
                            ) : (
                              <GoPlus aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        <div
                          id={`faq-answer-${itemId}`}
                          className={styles.answerWrapper}
                          hidden={!isOpen}
                        >
                          <p className={styles.faqAnswer}>{item.answer}</p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
