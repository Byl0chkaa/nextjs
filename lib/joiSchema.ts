import Joi from 'joi';

export type CarFormData = {
    brand: string;
    price: number;
    year: number;
};

export const joiSchema = Joi.object({
    brand: Joi.string().regex(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/).min(1).max(20).required().messages({
        'string.pattern.base': 'Min length 1, max length 20'
    }),

    price: Joi.number().min(1).max(1000000).required().messages({
        'number.min': 'Min price 1',
        'number.max': 'max price 1000000'
    }),

    year: Joi.number().min(1990).max(2026).required().messages({
        'number.min': 'Min year 1990',
        'number.max': 'Max year 2026'
    })
});

