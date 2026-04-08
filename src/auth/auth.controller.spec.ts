import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service:any;

  beforeEach(async () => {
    service = {
      signup : jest.fn(),
      validateUser: jest.fn(),
      findUsers: jest.fn()
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers:[
        {
          provide:AuthService,
          useValue:service,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  //SignUp

  it('checks the signup controller with calling signup service', async () => {
    service.signup.mockResolvedValue({id:1});

    const body = {
      email:'test@testmail.com',
      password:'1234'
    }
    const res = await controller.signup(body);

    expect(service.signup).toHaveBeenCalledWith(body.email, body.password)
    expect(res).toEqual({id:1})
  })

  //login Success

  it('checks Success login controler with validaion service', async () => {
    const mockUser = {id:7}
    service.validateUser.mockResolvedValue(mockUser)
    const session:any = {};
    const res = await controller.login(
      {email:'test@testmail.com', password:'1234'}, session
    );
    expect(service.validateUser).toHaveBeenCalledWith('test@testmail.com', '1234')
    expect(session.userId).toBe(7)
    expect(res).toEqual({message:'Logged in'});
  })

//login Fail

  it('check login fail', async () => {
  service.validateUser.mockResolvedValue(null)
  const session:any = {};
  const res = await controller.login(
      {email:'test@testmail.com', password:'1234'}, session
    );
  expect(session.userId).toBeUndefined()
  expect(res).toEqual({message:"invalid credintials"})
});


//logout
it('checks logout', async () => {
  const session:any= {destroy:jest.fn()}

  const res = await controller.logout(session);

  expect(session.destroy).toHaveBeenCalled()
  expect(res).toEqual({message:"loggedOut"})

})

 // get Users Unautherised
  it('getUsers Unauthorized if no session', async () => {
    const session: any = {};

    const res = await controller.getUsers(session);

    expect(res).toEqual({ message: 'Unauthorized' });
  });

  // get users autherised
  it('getUsers with query params', async () => {
    const session: any = { userId: 1 };

    const mockResult = [{ id: 1, email: 'test@mail.com' }];
    service.findUsers.mockResolvedValue(mockResult);

    const res = await controller.getUsers(
      session,
      'test',
      'email',
      'DESC',
      5,
      2,
    );

    expect(service.findUsers).toHaveBeenCalledWith({
      search: 'test',
      sortBy: 'email',
      order: 'DESC',
      limit: 5,
      page: 2,
    });

    expect(res).toEqual(mockResult);
  });

  // with query
  it('getUsers with query values', async () => {
    const session: any = { userId: 1 };

    service.findUsers.mockResolvedValue([]);

    await controller.getUsers(session);

    expect(service.findUsers).toHaveBeenCalledWith({
      search: undefined,
      sortBy: 'id',
      order: 'ASC',
      limit: 10,
      page: 1,
    });
  });

});


