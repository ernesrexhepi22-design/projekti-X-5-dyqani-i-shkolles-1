USE dyqani_gjin_gazulli;

INSERT INTO roles (id,name) VALUES
(1,'Nxënës'),(2,'Administrator'),(3,'Mësimdhënës'),(4,'Menaxher'),(5,'Vizitor');

INSERT INTO users (id,role_id,full_name,email,password_hash) VALUES
(1,1,'Arta Berisha','arta@example.test','demo_hash_1'),
(2,1,'Blerim Krasniqi','blerim@example.test','demo_hash_2'),
(3,2,'Admin Demo','admin@example.test','demo_hash_3'),
(4,3,'Mësimdhënës Demo','mesimdhenes@example.test','demo_hash_4'),
(5,4,'Menaxher Demo','menaxher@example.test','demo_hash_5');

INSERT INTO categories (id,name) VALUES
(1,'Fletore'),(2,'Shkrim'),(3,'Matematikë'),(4,'Art'),(5,'Organizim');

INSERT INTO products (id,category_id,name,price,stock) VALUES
(1,1,'Fletore A4 me vija',1.20,50),
(2,2,'Laps HB',0.30,100),
(3,3,'Kalkulator shkollor',6.50,15),
(4,4,'Ngjyra druri 12 copë',2.80,25),
(5,5,'Dosje plastike',0.70,40);

INSERT INTO orders (id,user_id,customer_name,class_name,phone,status,total) VALUES
(1,1,'Arta Berisha','X-5','044111111','Në pritje',2.40),
(2,2,'Blerim Krasniqi','X-5','044222222','Pranuar',0.60),
(3,NULL,'Drita Demo','X-4','044333333','Përfunduar',6.50),
(4,1,'Arta Berisha','X-5','044111111','Anuluar',1.40),
(5,2,'Blerim Krasniqi','X-5','044222222','Në pritje',2.80);

INSERT INTO order_items (id,order_id,product_id,quantity,unit_price) VALUES
(1,1,1,2,1.20),
(2,2,2,2,0.30),
(3,3,3,1,6.50),
(4,4,5,2,0.70),
(5,5,4,1,2.80);
