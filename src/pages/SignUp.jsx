import { useRef } from 'react'

export default function SignUp() {
  const toastRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      reason: formData.get('reason'),
      acknowledged: formData.get('acknowledged') === 'on',
    }

    console.log('Sign up request:', data)

    // Show toast
    if (toastRef.current) {
      toastRef.current.createToast({
        message: 'Sign up request submitted successfully!',
        type: 'success',
        duration: 3000,
      })
    }

    // Reset form
    e.target.reset()
  }

  return (
    <div className="sgds:flex sgds:flex-col sgds:gap-layout-md sgds:p-layout-md">

      {/* Form Header */}
      <div>
        <h1 className="sgds:text-heading-lg sgds:font-semibold sgds:text-default sgds:mb-component-xs">
          Request Claude Subscription
        </h1>
        <p className="sgds:text-body-md sgds:text-muted">
          Complete the form below to request access to Claude subscription
        </p>
      </div>

      {/* Form */}
      <form id="signup-form" onSubmit={handleSubmit} className="sgds:flex sgds:flex-col sgds:gap-layout-md">

        {/* Section 1: Personal Information */}
        <div>
          <h5 className="sgds:text-heading-sm sgds:font-semibold sgds:text-default sgds:mb-component-md">
            Personal Information
          </h5>
          <div className="sgds:flex sgds:flex-col sgds:gap-component-md">

            <sgds-input
              label="Full Name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              hasFeedback="both"
              invalidFeedback="Please enter your full name"
            />

            <sgds-input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email address"
              required
              hasFeedback="both"
              invalidFeedback="Please enter a valid email address"
            />
          </div>
        </div>

        {/* Section 2: Request Details */}
        <div>
          <h5 className="sgds:text-heading-sm sgds:font-semibold sgds:text-default sgds:mb-component-md">
            Request Details
          </h5>
          <div className="sgds:flex sgds:flex-col sgds:gap-component-md">

            <sgds-textarea
              label="Reason for Request"
              name="reason"
              placeholder="Explain why you need Claude subscription access..."
              required
              minlength="20"
              hasFeedback="both"
              hintText="Minimum 20 characters"
              invalidFeedback="Please provide a reason (minimum 20 characters)"
            />
          </div>
        </div>

        {/* Section 3: Acknowledgement */}
        <div>
          <h5 className="sgds:text-heading-sm sgds:font-semibold sgds:text-default sgds:mb-component-md">
            Acknowledgement
          </h5>
          <div className="sgds:flex sgds:flex-col sgds:gap-component-md">

            <sgds-checkbox
              name="acknowledged"
              required
              hasFeedback="both"
              invalidFeedback="You must acknowledge to proceed"
            >
              I acknowledge that I have read and agree to the Claude subscription terms and conditions
            </sgds-checkbox>
          </div>
        </div>

        {/* Form Actions */}
        <div className="sgds:flex sgds:gap-component-md sgds:justify-end sgds:pt-component-lg">
          <sgds-button variant="outline" type="reset">
            Clear Form
          </sgds-button>
          <sgds-button variant="primary" type="submit">
            Submit Request
          </sgds-button>
        </div>
      </form>

      {/* Toast Container */}
      <sgds-toast-group ref={toastRef}></sgds-toast-group>
    </div>
  )
}
