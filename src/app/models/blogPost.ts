export default class BlogPost {
  public id: number;
  public handle: string;
  public title: string;
  public paragraphs: string[];
  public excerpt: string;
  public imageUrl: string;
  public clearImageUrl: string;
  public imageParagraphIndex: string;
  public created: string;
  public author: string = 'PlateX';
  public summary: string;
  public active: boolean;
  public html: string;
}
