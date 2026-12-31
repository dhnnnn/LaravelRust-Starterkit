use laravel::auth::{Auth, Authenticated, Authenticate, RedirectIfAuthenticated};
use laravel::hash::Password;
use laravel::inertia::{self, Inertia, Page, props};
use laravel::prelude::*;

use crate::models::User;

/// The page a signed-in user lands on after login.
#[laravel::auth::page(home)]
pub async fn dashboard(user: Authenticated<User>) -> Page {
    inertia::render(
        "Dashboard",
        props! { 
            "user" => user.name.clone(), 
            "email" => user.email.clone() 
        },
    )
}

#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("Auth/Login", props! {})
}

#[laravel::input]
#[validate(anyone)]
pub struct Login {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required)]
    password: Password,
    #[serde(default)]
    remember: bool,
}

pub async fn login(auth: Auth<User>, form: Valid<Login>) -> laravel::Result<Redirect> {
    auth.attempt(&form.email, &form.password)
        .remember(form.remember)
        .await?;

    Ok(Redirect::intended(dashboard, ()))
}

pub async fn logout(auth: Auth<User>, inertia: Inertia) -> laravel::Result<Redirect> {
    auth.logout().await?;

    inertia.clear_history();

    Ok(Redirect::to("/"))
}

/// Pages only guests need (login form).
pub fn guest_routes(route: &mut Router) {
    route
        .middleware(RedirectIfAuthenticated)
        .group(|route| {
            route.get("/login", show_login);
            route.post("/login", login);
        });
}

/// Routes that require a signed-in user.
pub fn auth_routes(route: &mut Router) {
    route
        .middleware(Authenticate)
        .group(|route| {
            route.get("/dashboard", dashboard);
            route.post("/logout", logout);
        });
}
