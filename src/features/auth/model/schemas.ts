import * as yup from "yup"

export const loginSchema = yup.object({
  email: yup
    .string()
    .required("Введите email")
    .email("Некорректный email"),
  password: yup
    .string()
    .required("Введите пароль")
    .min(6, "Минимум 6 символов"),
})

export const registerSchema = yup.object({
  firstName: yup.string().required("Введите имя").min(2, "Минимум 2 символа"),
  lastName: yup.string().required("Введите фамилию").min(2, "Минимум 2 символа"),
  email: yup.string().required("Введите email").email("Некорректный email"),
  password: yup
    .string()
    .required("Введите пароль")
    .min(8, "Минимум 8 символов")
    .matches(/[A-Za-zА-Яа-я]/, "Должна быть хотя бы одна буква")
    .matches(/[0-9]/, "Должна быть хотя бы одна цифра"),
  confirmPassword: yup
    .string()
    .required("Подтвердите пароль")
    .oneOf([yup.ref("password")], "Пароли не совпадают"),
  agree: yup
    .boolean()
    .oneOf([true], "Необходимо согласие на обработку данных")
    .required(),
})

export const recoverySchema = yup.object({
  email: yup.string().required("Введите email").email("Некорректный email"),
})

export type LoginFormValues = yup.InferType<typeof loginSchema>
export type RegisterFormValues = yup.InferType<typeof registerSchema>
export type RecoveryFormValues = yup.InferType<typeof recoverySchema>
