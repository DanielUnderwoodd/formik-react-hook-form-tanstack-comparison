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
import { DragIndicator } from "@mui/icons-material";
import {
	Box,
	Button,
	Container,
	FormControlLabel,
	ListItem,
	TextField,
	Typography,
	Checkbox as MuiCheckbox,
} from "@mui/material";
import * as React from "react";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { defaultUserValues } from "@/types/user";

/** ── Zod schema ───────────────────────────────────────── */
const userInfoSchema = z.object({
	id: z.number().optional(),
	firstName: z.string().nonempty("First name is required"),
	lastName: z.string().nonempty("Last name is required"),
	isActive: z.boolean(),
});

const formSchema = z.object({
	people: z.array(userInfoSchema),
});

export function TanstackFormPage() {
	// Ensure defaultUserValues is Person[]

	const form = useForm({
		defaultValues: {
			people: defaultUserValues.map((person) => ({
				...person,
				isActive: true,
			})),
		}, // Zod works directly via Standard Schema support
		validators: { onChange: formSchema },
		onSubmit: async ({ value }) => {
			console.log("Submitted data:", value);
		},
	});

	const getErrMsg = (err: unknown): string =>
		typeof err === "string"
			? err
			: ((err as { message?: string })?.message ?? "");

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 8 },
		}),
	);

	return (
		<Container maxWidth="sm" sx={{ mt: 4 }}>
			<Typography variant="h5" gutterBottom>
				Editable + Draggable Users Form
			</Typography>

			{/* TanStack Form uses a normal <form> and form.handleSubmit() */}
			<form
				onSubmit={(e) => {
					e.preventDefault();
					e.stopPropagation();
					form.handleSubmit();
				}}
			>
				{/* Array field wrapper gives us array helpers like moveValue */}
				<form.Field name="people">
					{(peopleField) => {
						const items = peopleField.state.value.map((_, i) => `${i}`);
						const firstErr = peopleField.state.meta.errors[0];
						const helper = getErrMsg(firstErr);
						const onDragEnd = (event: DragEndEvent) => {
							const { active, over } = event;
							if (!over) return;
							const oldIndex = Number(active.id);
							const newIndex = Number(over.id);
							if (oldIndex !== newIndex) {
								peopleField.moveValue(oldIndex, newIndex);
							}
						};

						return (
							<DndContext
								sensors={sensors}
								collisionDetection={closestCenter}
								onDragEnd={onDragEnd}
							>
								<SortableContext
									items={items}
									strategy={verticalListSortingStrategy}
								>
									{peopleField.state.value.map((person, index) => (
										<SortableItem key={person.id} id={`${index}`}>
											<Box display="flex" gap={4}>
												<form.Field name={`people[${index}].isActive`}>
													{(checkboxField) => (
														<FormControlLabel
															control={
																<MuiCheckbox
																	checked={checkboxField.state.value}
																	onChange={(e) =>
																		checkboxField.handleChange(e.target.checked)
																	}
																	color="primary"
																/>
															}
															label=""
															sx={{ mr: 0, minWidth: 42 }}
														/>
													)}
												</form.Field>
												{/* firstName */}
												<form.Field name={`people[${index}].firstName`}>
													{(field) => (
														<TextField
															label="First Name"
															disabled={!person.isActive}
															variant="outlined"
															value={field.state.value ?? ""}
															onBlur={field.handleBlur}
															onChange={(e) =>
																field.handleChange(e.target.value)
															}
															error={field.state.meta.errors.length > 0}
															helperText={
																field.state.meta.errors.length > 0 ? (
																	<span style={{ color: "#d32f2f" }}>
																		{field.state.meta.errors[0]?.message}
																	</span>
																) : null
															}
														/>
													)}
												</form.Field>

												{/* lastName */}
												<form.Field name={`people[${index}].lastName`}>
													{(field) => (
														<TextField
															label="Last Name"
															variant="outlined"
															disabled={!person.isActive}
															value={field.state.value ?? ""}
															onBlur={field.handleBlur}
															onChange={(e) =>
																field.handleChange(e.target.value)
															}
															error={field.state.meta.errors.length > 0}
															helperText={
																field.state.meta.errors.length > 0 ? (
																	<span style={{ color: "#d32f2f" }}>
																		{field.state.meta.errors[0]?.message}
																	</span>
																) : null
															}
														/>
													)}
												</form.Field>
											</Box>
										</SortableItem>
									))}
								</SortableContext>
							</DndContext>
						);
					}}
				</form.Field>

				<Button
					type="submit"
					variant="contained"
					color="primary"
					sx={{ mt: 2 }}
				>
					Submit
				</Button>
			</form>
		</Container>
	);
}

/** ── Sortable item ───────────────────────────────────── */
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
		<ListItem ref={setNodeRef} sx={style} {...attributes} {...listeners}>
			<Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
			<DragIndicator sx={{ cursor: "grab", ml: 2 }} />
		</ListItem>
	);
}
