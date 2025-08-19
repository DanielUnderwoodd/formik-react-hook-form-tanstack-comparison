import { FormProvider, useForm } from "react-hook-form";
import { defaultUserValue, User } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";

import { z } from "zod";

const schema = z.object({
	firstName: z.string().nonempty(),
	lastName: z.string().nonempty(),
});

export function ReactHookFormPage() {
	const methods = useForm({
		defaultValues: defaultUserValue,
		resolver: zodResolver(schema),
		mode: "onChange",
	});

	const { register, handleSubmit } = methods;

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit((data) => console.log(data))}>
				<input {...register("firstName")} />
				<ErrorMessage
					name="firstName"
					render={({ message }) => <p>{message}</p>}
				/>

				<input {...register("lastName", { required: true })} />
				<ErrorMessage
					name="lastName"
					render={({ message }) => <p>{message}</p>}
				/>
				<input type="submit" />
			</form>
		</FormProvider>
	);
}
