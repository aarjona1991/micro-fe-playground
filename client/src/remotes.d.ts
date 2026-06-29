declare module "app/Button" {
    import { ComponentType } from "react";

    const Button: ComponentType<{ handleCount: () => void }>;
    export default Button;
}