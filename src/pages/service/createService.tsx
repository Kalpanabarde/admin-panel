import {
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
} from 'react-admin';

export const createService = () => (
  <Create>
    <SimpleForm>
      {/* Service Name */}
      <TextInput
        source="name"
        label="Service Name"
        required
      />

      {/* Price */}
      <NumberInput
        source="price"
        label="Price"
        required
      />

      {/* Icon */}
      <TextInput
        source="icon"
        label="Icon (Emoji or URL)"
        helperText="Example: 🚗 or https://icon-url"
      />
    </SimpleForm>
  </Create>
);
