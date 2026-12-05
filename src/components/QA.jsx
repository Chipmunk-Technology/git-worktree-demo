import { useState } from 'react';
import { QA_ITEMS } from '../data/qa';

function QA() {
    const [openId, setOpenId] = useState(null);

    function toggle(id) {
        setOpenId((current) => (current === id ? null : id));
    }

    return (
        <section className="qa" id="qa" aria-labelledby="qa-title">
            <div className="container">
                <div className="section-header">
                    <span className="section-header__badge">常見問題</span>
                    <h2 id="qa-title" className="section-header__title">
                        開始之前，先看看這些問題
                    </h2>
                    <p className="section-header__desc">
                        試用、資料搬遷、方案差異與安全防護，一次說清楚。
                    </p>
                </div>

                <div className="qa__list">
                    {QA_ITEMS.map((item) => {
                        const panelId = `qa-answer-${item.id}`;
                        const isOpen = openId === item.id;

                        return (
                            <div
                                key={item.id}
                                className={`qa__item${isOpen ? ' qa__item--open' : ''}`}
                            >
                                <h3 className="qa__heading">
                                    <button
                                        type="button"
                                        className="qa__question"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => toggle(item.id)}
                                    >
                                        <span className="qa__question-text">{item.question}</span>
                                        <span className="qa__chevron" aria-hidden="true" />
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    className="qa__answer"
                                    role="region"
                                    hidden={!isOpen}
                                >
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default QA;
