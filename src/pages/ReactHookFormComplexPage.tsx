import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { DragIndicator } from "@mui/icons-material";
import {
	Box,
	Button,
	Container,
	ListItem,
	TextField,
	Typography,
	FormControlLabel,
	Checkbox as MuiCheckbox,
} from "@mui/material";
import type React from "react";
import {
	Controller,
	type FieldValues,
	FormProvider,
	useFieldArray,
	useForm,
} from "react-hook-form";
import { z } from "zod";
import { defaultUserValuesWithOutId } from "@/types/user";

const userInfoSchema = z.object({
	firstName: z.string().nonempty(),
	lastName: z.string().nonempty(),
	isActive: z.boolean().default(true),
});

const formSchema = z.object({
	people: z.array(userInfoSchema),
});

export function ReactHookFormComplexPage() {
	const methods = useForm({
		resolver: zodResolver(formSchema),
		mode: "onChange",
		defaultValues: {
			people: defaultUserValuesWithOutId.map((person) => ({
				...person,
				isActive: true,
			})),
		},
	});
	const { control, handleSubmit } = methods;

	const { fields, move } = useFieldArray({
		name: "people",
		control,
	});

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
	);

	const onDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		if (active.id !== over?.id) {
			const oldIndex = fields.findIndex((f) => f.id === active.id);
			const newIndex = fields.findIndex((f) => f.id === over?.id);
			move(oldIndex, newIndex);
		}
	};

	const onSubmit = (data: FieldValues) => {
		console.log("Submitted data:", data);
	};

	return (
		<Container maxWidth="sm" sx={{ mt: 4 }}>
			<Typography variant="h5" gutterBottom>
				Editable + Draggable Users Form
			</Typography>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit)}>
					<DndContext
						sensors={sensors}
						collisionDetection={closestCenter}
						onDragEnd={onDragEnd}
					>
						<SortableContext
							items={fields.map((f) => f.id)}
							strategy={verticalListSortingStrategy}
						>
							{fields.map((field, index) => (
								<SortableItem key={field.id} id={field.id}>
									<Box display="flex" gap={4}>
										<Controller
											name={`people.${index}.isActive`}
											control={control}
											render={({ field: { value, onChange } }) => (
												<FormControlLabel
													control={
														<MuiCheckbox
															checked={value}
															onChange={(e) => onChange(e.target.checked)}
															color="primary"
														/>
													}
													label=""
													sx={{ mr: 0, minWidth: 42 }}
												/>
											)}
										/>
										<Box display="flex" gap={2} flex={1}>
											<Controller
												control={control}
												name={`people.${index}.firstName`}
												render={({ field }) => (
													<TextField
														{...field}
														label="First Name"
														variant="outlined"
														disabled={
															!methods.watch(`people.${index}.isActive`)
														}
														helperText={
															<ErrorMessage
																name={`people.${index}.firstName`}
																render={({ message }) => (
																	<span className="error-message">
																		{message}
																	</span>
																)}
															/>
														}
														fullWidth
													/>
												)}
											/>
											<Controller
												control={control}
												name={`people.${index}.lastName`}
												render={({ field }) => (
													<TextField
														{...field}
														label="Last Name"
														variant="outlined"
														disabled={
															!methods.watch(`people.${index}.isActive`)
														}
														helperText={
															<ErrorMessage
																name={`people.${index}.lastName`}
																render={({ message }) => (
																	<span className="error-message">
																		{message}
																	</span>
																)}
															/>
														}
														fullWidth
													/>
												)}
											/>
										</Box>
									</Box>
								</SortableItem>
							))}
						</SortableContext>
					</DndContext>

					<Button
						type="submit"
						variant="contained"
						color="primary"
						sx={{ mt: 2 }}
					>
						Submit
					</Button>
				</form>
			</FormProvider>
		</Container>
	);
}

function SortableItem({
	id,
	children,
}: {
	id: string;
	children: React.ReactNode;
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({ id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		marginBottom: "16px",
		padding: "16px",
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "16px",
		border: "1px solid #eee",
		borderRadius: "4px",
		backgroundColor: "#fff",
	};

	return (
		<ListItem ref={setNodeRef} sx={style} {...attributes} component="div">
			<Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
			<Box
				{...listeners}
				sx={{ cursor: "grab", display: "flex", alignItems: "center" }}
			>
				<DragIndicator color="action" />
			</Box>
		</ListItem>
	);
}
