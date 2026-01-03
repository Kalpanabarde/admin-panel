import { DeleteButton, useNotify, useDataProvider } from "react-admin";

const CustomerDeleteButton = (props: any) => {
  const notify = useNotify();
  const dataProvider = useDataProvider();

  return (
    <DeleteButton
      {...props}
      mutationOptions={{
        onSuccess: (data) => {
          // ✅ Update cache so the list reflects deletion immediately
          dataProvider.delete("customers", {
            id: data.id,
            previousData: data,
          });

          // ✅ Show notification
          notify("Customer deleted successfully", { type: "success" });
        },
      }}
    />
  );
};

export default CustomerDeleteButton;
