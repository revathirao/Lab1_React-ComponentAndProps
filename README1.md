                Lab1-React Component 

Project Overview

    This project demonstrates the creation of reusable React components with TypeScript and CSS, including type-safe props, optional content, and component composition.
    It includes:
    AlertBox – for displaying alerts.
    UserProfileCard – for displaying user information.
    ProductDisplay – for displaying product details.
    All components are flexible, reusable, and type-safe, supporting optional props and nested children.
---------------------------------------------------------------------------------------------

Features

1. AlertBox Component
    Supports four types: success, error, warning, info.
    Optional close button.
    Optional children for extra content.

2. User Profile Card
    Displays user avatar, name, email, and role.
    Optional props: showEmail, showRole.
    Supports onEdit callback for editing the user.
    Supports nested children content.

3. Product Display
    Shows product image, name, price, description, and stock status.
    Optional props: showDescription, showStockStatus.
    Supports onAddToCart callback.
    Supports nested children content like promotions or messages.

4. Type Safety
    All props are strictly typed with TypeScript interfaces.
    Constrained props use literal types (e.g., AlertType).

5. Flexible Layout
    Components use flex for responsive layout.
    Cards support dynamic content via children.
-------------------------------------------------------------------------------------
Challenges

    Handling optional props without breaking layouts.
    Ensuring type safety for callbacks and dynamic content.
    Aligning avatar + text while keeping components responsive.
    Styling dynamic elements like stock status based on product availability.
    Implementing flexible component composition with children.
--------------------------------------------------------------------------------------------------------------
Reflection

1. How did you handle optional props in your components?

    I used TypeScript optional properties (?) in the component interfaces, e.g., showEmail?: boolean, onEdit?: (userId: string) => void.
    Inside the components, I used conditional rendering:

    const email = showEmail ? <p>{user.email}</p> : null;
    const editButton = onEdit ? <button onClick={() => onEdit(user.id)}>Edit</button> : null;
    This approach allows components to gracefully handle missing props without breaking.
-----------------------------------------------------------------------------------------------------

2. What considerations did you make when designing the component interfaces?
    Clarity and specificity: Defined clear interfaces for each component (UserProfileCardProps, ProductDisplayProps, AlertBoxProps).
    Optional vs required props: Only required what the component cannot work without (user for User component, product for ProductDisplay).
    Extensibility: Added children?: React.ReactNode to allow nested content inside components.
    Type safety: Ensured types match exactly what’s expected (e.g., product.inStock is boolean, user.id is string).
------------------------------------------------------------------------------------------------------------------

3. How did you ensure type safety across your components?
    By defining TypeScript interfaces and explicitly typing component props:
    export interface UserProfileCardProps { user: User; showEmail?: boolean; onEdit?: (userId: string) => void; }
    TypeScript automatically checks that any props passed match the interface.
    Used literal types for constrained values, e.g., AlertType = 'success' | 'error' | 'warning' | 'info'.
------------------------------------------------------------------------------------------------------------------

4. What challenges did you face when implementing component composition?

    Ensuring nested children render correctly in multiple places (User, ProductDisplay, AlertBox).
    Coordinating TypeScript types across components to prevent runtime errors when passing callbacks like onEdit or onAddToCart.

------------------------------------------------------------------------------------------------------------------