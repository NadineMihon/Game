import React, { useEffect, useState } from "react";
import './question.scss'
import { ModalWindow } from "./components/ModalWindow";

export const QuestionPage = () => {
    const [answer, setAnswer] = useState('');

    useEffect(() => {
        let timeoutId;

        if (answer !== '') {
            timeoutId = setTimeout(() => {
                setAnswer('');
            }, 2000);
        }

        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, [answer]);

    return (
        <div className="question-page-wrapper">
            <div className="question-page">
                <div className="question">
                    Цвет фона - синий?
                </div>
                <div className="button-wrapper">
                    <button 
                        className="button"
                        onClick={() => setAnswer('true')}
                    >
                            Конечно!
                    </button>
                    <button 
                        className="button"
                        onClick={() => setAnswer('false')}
                    >
                            Нет, он красный
                    </button>
                    <button 
                        className="button"
                        onClick={() => setAnswer('no response')}
                    >
                            Затрудняюсь ответить
                    </button>
                </div>
                {
                    answer === 'true' 
                        && <ModalWindow message={'Вы правы!'} classItem={'success'} />
                     
                }
                {
                    answer === 'false' 
                        && <ModalWindow message={'Нет, это не так!'} classItem={'error'} />
                }
                {
                    answer === 'no response' 
                        && <ModalWindow message={'Ну и ладно!'} classItem={'warning'} />
                }
            </div>
        </div>
    )
};