use laravel::prelude::*;

use crate::http::handlers::{auth, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    auth::guest_routes(route);
    auth::auth_routes(route);

    route.fallback(async || laravel::abort(404));
}
