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
	ListItem,
	TextField,
	Typography,
	FormControlLabel,
	Checkbox as MuiCheckbox,
} from "@mui/material";
import {
	ErrorMessage,
	Field,
	FieldArray,
	Form,
	Formik,
	useFormikContext,
} from "formik";
import type React from "react";
import * as Yup from "yup";
import { defaultUserValues } from "@/types/user";

// Updated Yup schema with isActive field
const userInfoSchema = Yup.object().shape({
	firstName: Yup.string().required("Required"),
	lastName: Yup.string().required("Required"),
	isActive: Yup.boolean().default(true),
});

const formSchema = Yup.object().shape({
	people: Yup.array().of(userInfoSchema),
});

export function FormikFormPage() {
	return (
		<Container maxWidth="sm" sx={{ mt: 4 }}>
			<Typography variant="h5" gutterBottom>
				Editable + Draggable Users Form
			</Typography>
			<Formik
				initialValues={{
					people: defaultUserValues.map((person) => ({
						...person,
						isActive: true, // Initialize all as active
					})),
				}}
				validationSchema={formSchema}
				onSubmit={(values) => {
					console.log("Submitted data:", values);
				}}
			>
				{({ values }) => (
					<Form>
						<FieldArray name="people">
							{({ move }) => <PeopleList move={move} people={values.people} />}
						</FieldArray>
						<Button
							type="submit"
							variant="contained"
							color="primary"
							sx={{ mt: 2 }}
						>
							Submit
						</Button>
					</Form>
				)}
			</Formik>
		</Container>
	);
}

function PeopleList({
	move,
	people,
}: {
	move: (from: number, to: number) => void;
	people: any[];
}) {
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
			const oldIndex = people.findIndex((f) => f.id === active.id);
			const newIndex = people.findIndex((f) => f.id === over?.id);
			move(oldIndex, newIndex);
		}
	};

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragEnd={onDragEnd}
		>
			<SortableContext
				items={people.map((p) => p.id)}
				strategy={verticalListSortingStrategy}
			>
				{people.map((person, index) => (
					<SortableItem key={person.id} id={person.id}>
						<Box display="flex" alignItems="center" gap={2} width="100%">
							<FormControlLabel
								control={
									<Field
										name={`people.${index}.isActive`}
										as={MuiCheckbox}
										color="primary"
									/>
								}
								label=""
								sx={{ mr: 0, minWidth: 42 }}
							/>
							<Box display="flex" gap={2} flex={1}>
								<Field
									name={`people.${index}.firstName`}
									as={TextField}
									label="First Name"
									variant="outlined"
									disabled={!person.isActive}
									helperText={
										<ErrorMessage
											name={`people.${index}.firstName`}
											render={(msg: string) => (
												<span className="error-message">{msg}</span>
											)}
										/>
									}
									fullWidth
								/>
								<Field
									name={`people.${index}.lastName`}
									as={TextField}
									label="Last Name"
									variant="outlined"
									disabled={!person.isActive}
									helperText={
										<ErrorMessage
											name={`people.${index}.lastName`}
											render={(msg: string) => (
												<span className="error-message">{msg}</span>
											)}
										/>
									}
									fullWidth
								/>
							</Box>
						</Box>
					</SortableItem>
				))}
			</SortableContext>
		</DndContext>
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
