namespace User {
  export class Auth {
    login(): void {
      console.log("Email pwd verified, user logged in");
    }
  }

  export function isAuthorized(): boolean {
    const user: boolean = true;
    return user;
  }
}

namespace Admin {
  export class Auth {
    login(): void {
      console.log("Admin logged in, here's some site info");
    }
  }

  export function isAuthorized(): boolean {
    const admin: boolean = true;
    return admin;
  }
}

const user1 = new User.Auth();
user1.login();

const admin1 = new Admin.Auth();
admin1.login();
