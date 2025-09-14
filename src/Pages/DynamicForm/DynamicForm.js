import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";

const DynamicForm = ({
  fields,
  initialValues,
  validationSchema,
  onSubmit,
  buttonTitle,
  id,
  postLoading,
  arrayFields,
  allowAddRow = false,
  allowRemoveRow = false,
  bgImage,
  onBoard = false,
}) => {
  const [filePreviews, setFilePreviews] = useState({});
  const checkRef = React.useRef();

  useEffect(() => {
    if (checkRef.current && initialValues.active !== undefined) {
      checkRef.current.checked = Boolean(initialValues.active);
    }
  }, [initialValues.active]);

  const handleFileChange = (event, setFieldValue, name, multiple) => {
    const files = event.currentTarget.files;
    if (multiple) {
      setFieldValue(name, Array.from(files));
      const previews = Array.from(files).map((file) =>
        file.type.startsWith("image/") ? URL.createObjectURL(file) : null
      );
      setFilePreviews((prev) => ({ ...prev, [name]: previews }));
    } else {
      const file = files[0];
      setFieldValue(name, file);
      if (file && file.type.startsWith("image/")) {
        setFilePreviews((prev) => ({
          ...prev,
          [name]: URL.createObjectURL(file),
        }));
      }
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ setFieldValue, values, isSubmitting }) => (
        <div
          style={{
            position: "relative",
            borderRadius: "12px",
            overflow: "hidden",
            minHeight: "100%",
          }}
        >
          {/* Background Image Layer */}
          <div
            // style={{
            //   backgroundImage: bgImage ? `url(${bgImage})` : "none",
            //   backgroundSize: "cover",
            //   backgroundPosition: "center",
            //   backgroundRepeat: "no-repeat",
            //   filter: "blur(8px)",
            //   position: "absolute",
            //   top: 0,
            //   left: 0,
            //   right: 0,
            //   bottom: 0,
            //   zIndex: 0,
            // }}
          />

          {/* Foreground Form */}
          <Form
            className="p-4"
            style={{
              position: "relative",
              zIndex: 1,
              backgroundColor: "white",
              borderRadius: "12px",
              color: "black",
            }}
          >
            <h3 className="mb-4 text-black">
              {id ? "Update" : "Create"} {buttonTitle}
            </h3>
            <div className="row">
            {fields.map((field) => (
              <div key={field.name} className={`mb-3 col-md-${field.col || 6}`}>
                {field.type !== "checkbox" &&
                    field.type !== "checkboxActive" && (
                      <label
                        className="form-label fw-bold"
                        style={{ color: "#1d222e" }}
                      >
                        {field.label}
                      </label>
                  )}

                {/* File Upload */}
                {field.type === "file" ? (
                  <>
                    <input
                      type="file"
                      className="form-control"
                      accept={field.accept || "*"}
                      multiple={field.multiple || false}
                      onChange={(e) =>
                        handleFileChange(
                          e,
                          setFieldValue,
                          field.name,
                          field.multiple
                        )
                      }
                      style={{
                        // backgroundColor: "transparent",
                        color: "black",
                        border: "1px solid black",
                      }}
                    />
                    {filePreviews[field.name] &&
                      (Array.isArray(filePreviews[field.name]) ? (
                        filePreviews[field.name].map(
                          (src, i) =>
                            src && (
                              <img
                                key={i}
                                src={src}
                                alt="preview"
                                className="mt-2 rounded border me-2"
                                style={{
                                  width: "100px",
                                  height: "100px",
                                  objectFit: "cover",
                                }}
                              />
                            )
                        )
                      ) : (
                        <img
                          src={filePreviews[field.name]}
                          alt="preview"
                          className="mt-2 rounded border"
                          style={{
                            width: "120px",
                            height: "120px",
                            objectFit: "cover",
                          }}
                        />
                      ))}
                  </>
                ) : field.as === "select" ? (
                  <Field
                    as="select"
                    name={field.name}
                    className="form-control"
                    style={{
                      // backgroundColor: "rgba(255,255,255,0.1)",
                      color: "black",
                      border: "1px solid black",
                    }}
                  >
                    {field.loading ? (
                      <option disabled>Loading...</option>
                    ) : (
                      field.options.map((opt) => (
                        <option
                          className="text-black"
                          key={opt.value}
                          value={opt.value}
                        >
                          {opt.label}
                        </option>
                      ))
                    )}
                  </Field>
                ) : field.type === "checkbox" ? (
                  <div className="form-check d-flex align-items-center h-100">
                    <input
                      type="checkbox"
                      name={field.name}
                      id={field.name}
                      className="form-check-input"
                      checked={!!values[field.name]}
                      onChange={(e) =>
                        setFieldValue(field.name, e.target.checked)
                      }
                      style={{
                        // backgroundColor: "transparent",
                        color: "black",
                        border: "1px solid black",
                      }}
                    />
                    <label
                      className="form-check-label ps-1 pt-1"
                      htmlFor={field.name}
                      style={{
                        // backgroundColor: "rgba(255,255,255,0.1)",
                        color: "black",
                        // border: "1px solid black",
                      }}
                    >
                      {field.label}
                    </label>
                  </div>
                ) : field.type === "checkboxActive" ? (
                  <div className="form-check d-flex align-items-center h-100 mt-3">
                    <input
                      type="checkbox"
                      name={field.name}
                      id={field.name}
                      className="form-check-input"
                      ref={checkRef}
                      onChange={(e) =>
                        setFieldValue("active", e.target.checked)
                      }
                      style={{
                        // backgroundColor: "transparent",
                        color: "black",
                        border: "1px solid black",
                      }}
                    />
                    <label
                      className="form-check-label ps-1 pt-1"
                      htmlFor={field.name}
                      style={{
                        // backgroundColor: "rgba(255,255,255,0.1)",
                        color: "black",
                        border: "1px solid black",
                        border: "none",
                      }}
                    >
                      {field.label}
                    </label>
                  </div>
                ) :
                (
                  <Field
                    name={field.name}
                    type={field.type}
                    as={field.as || "input"}
                    className="form-control"
                    placeholder={field.placeholder}
                    style={{
                      // backgroundColor: "rgba(255,255,255,0.1)",
                      color: "black",
                      border: "1px solid black",
                    }}
                  />
                )}

                <ErrorMessage
                  name={field.name}
                  component="div"
                  className="text-danger small mt-1"
                />
              </div>
            ))}
            </div>

            {/* Array Fields Section */}
            {arrayFields && (
              <div className="mt-4">
                <h5 className="text-black">{arrayFields.label || "Items"}</h5>
                <FieldArray name={arrayFields.name}>
                  {({ push, remove }) => (
                    <div>
                      {values[arrayFields.name] &&
                        values[arrayFields.name].map((_, index) => (
                          <div
                            key={index}
                            className="mb-3"
                            style={{
                              background: "rgba(255, 255, 255, 0.1)",
                              backdropFilter: "blur(6px)",
                              borderRadius: "12px",
                              padding: "16px",
                              border: "1px solid black",
                            }}
                          >
                            <div className="row mb-2">
                              {arrayFields.fields.map((f) => (
                                <div key={f.name} className="col-md-3 mb-3">
                                  {f.as === "select" ? (
                                    <Field
                                      as="select"
                                      name={`${arrayFields.name}[${index}].${f.name}`}
                                      className="form-control"
                                      style={{border:'1px solid black', color:'black'}}

                                    >
                                      {f.loading ? (
                                        <option disabled>Loading...</option>
                                      ) : (
                                        f.options.map((opt) => (
                                          <option
                                            key={opt.value}
                                            value={opt.value}
                                          >
                                            {opt.label}
                                          </option>
                                        ))
                                      )}
                                    </Field>
                                  ) : (
                                    <Field
                                      name={`${arrayFields.name}[${index}].${f.name}`}
                                      type={f.type}
                                      className="form-control"
                                      placeholder={f.placeholder}
                                      style={{border:'1px solid black',color:'black'}}
                                    />
                                  )}
                                  <ErrorMessage
                                    name={`${arrayFields.name}[${index}].${f.name}`}
                                    component="div"
                                    className="text-danger small"
                                  />
                                </div>
                              ))}
                            </div>

                            {/* Add / Remove Buttons */}
                            {/* <div className="d-flex justify-content-end gap-2">
                              {allowRemoveRow &&
                                values[arrayFields.name].length > 1 && (
                                  <button
                                    type="button"
                                    className="btn btn-danger mt-2"
                                    onClick={() => remove(index)}
                                  >
                                    Remove
                                  </button>
                                )}

                              {allowAddRow &&
                                index === values[arrayFields.name].length - 1 && (
                                  <button
                                    type="button"
                                    className="btn btn-primary mt-2"
                                    onClick={() =>
                                      push(
                                        arrayFields.fields.reduce((acc, f) => {
                                          acc[f.name] = "";
                                          return acc;
                                        }, {})
                                      )
                                    }
                                  >
                                    + Add Row
                                  </button>
                                )}
                            </div> */}
                          </div>
                        ))}
                    </div>
                  )}
                </FieldArray>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                backgroundColor: "#669feaff",
                color: "white",
                width: "200px",
                marginLeft: "80%",
              }}
              className="btn mt-3"
              disabled={isSubmitting || postLoading}
            >
              {onBoard
                ? `${buttonTitle}`
                : isSubmitting || postLoading
                ? `${id ? "Updating" : "Adding"} ${buttonTitle}`
                : `${id ? "Update" : "Add"} ${buttonTitle}`}
            </button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default DynamicForm;
