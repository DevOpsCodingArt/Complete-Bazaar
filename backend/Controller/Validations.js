import { check } from "express-validator";

export const firstNameValidator = check('firstName')
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2, max: 30 })
    .withMessage('First name must be between 2 and 30 characters')
    .matches(/^[A-Za-z\s]+$/)
    .withMessage('First name can only contain letters and spaces');

export const lastNameValidator = check('lastName')
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2, max: 30 })
    .withMessage('Last name must be between 2 and 30 characters')
    .matches(/^[A-Za-z\s]+$/)
    .withMessage('Last name can only contain letters and spaces');

export const emailValidator = check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail();

export const passwordValidator = check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character');

export const confirmPasswordValidator = check('confirmPassword')
    .notEmpty()
    .withMessage('Confirm password is required')
    .custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Passwords do not match');
        }
        return true;
    });

export const userTypeValidator = check('userType')
    .notEmpty()
    .withMessage('User type is required')
    .isIn(['buyer', 'seller'])
    .withMessage('User type must be either buyer or seller');
